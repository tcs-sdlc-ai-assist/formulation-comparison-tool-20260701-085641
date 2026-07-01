import React from 'react';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormulationComparison from '../FormulationComparison';

// Mock for scrollIntoView (JSDOM doesn't implement it)
window.HTMLElement.prototype.scrollIntoView = function() {};

describe('FormulationComparison', () => {
  beforeEach(() => {
    // Clear DOM between tests
    document.body.innerHTML = '';
  });

  it('renders the add button and empty state initially', () => {
    render(<FormulationComparison />);
    expect(screen.getByRole('button', { name: /add formulation option/i })).toBeInTheDocument();
    expect(screen.getByText(/no formulation options added yet/i)).toBeInTheDocument();
  });

  it('opens the add formulation modal and validates required fields', async () => {
    render(<FormulationComparison />);
    userEvent.click(screen.getByRole('button', { name: /add formulation option/i }));

    // Modal should open
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Try to submit with empty required fields
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/required/i);

    // Fill only some required fields
    userEvent.type(screen.getByLabelText(/formulation name/i), 'Test Formulation');
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/ingredient a/i);

    // Fill all required fields
    userEvent.clear(screen.getByLabelText(/ingredient a/i));
    userEvent.type(screen.getByLabelText(/ingredient a/i), '10');
    userEvent.clear(screen.getByLabelText(/ingredient b/i));
    userEvent.type(screen.getByLabelText(/ingredient b/i), '20');
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));

    // Modal should close and option should appear in table
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Test Formulation')).toBeInTheDocument();
  });

  it('prevents adding more than 5 formulation options and shows informative message', async () => {
    render(<FormulationComparison />);
    for (let i = 1; i <= 5; i++) {
      userEvent.click(screen.getByRole('button', { name: /add formulation option/i }));
      userEvent.type(screen.getByLabelText(/formulation name/i), `Formulation ${i}`);
      userEvent.clear(screen.getByLabelText(/ingredient a/i));
      userEvent.type(screen.getByLabelText(/ingredient a/i), `${i * 10}`);
      userEvent.clear(screen.getByLabelText(/ingredient b/i));
      userEvent.type(screen.getByLabelText(/ingredient b/i), `${i * 20}`);
      userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    }
    // Add button should be disabled
    const addBtn = screen.getByRole('button', { name: /add formulation option/i });
    expect(addBtn).toBeDisabled();

    // Try clicking add anyway
    userEvent.click(addBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent(/up to 5 formulation options/i);
  });

  it('allows editing a formulation option and updates the comparison view in real time', async () => {
    render(<FormulationComparison />);
    // Add one option
    userEvent.click(screen.getByRole('button', { name: /add formulation option/i }));
    userEvent.type(screen.getByLabelText(/formulation name/i), 'Formulation X');
    userEvent.clear(screen.getByLabelText(/ingredient a/i));
    userEvent.type(screen.getByLabelText(/ingredient a/i), '11');
    userEvent.clear(screen.getByLabelText(/ingredient b/i));
    userEvent.type(screen.getByLabelText(/ingredient b/i), '22');
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Click edit button
    const editBtn = screen.getByRole('button', { name: /edit formulation option 1/i });
    userEvent.click(editBtn);

    // Change name
    const nameInput = screen.getByLabelText(/formulation name/i);
    userEvent.clear(nameInput);
    userEvent.type(nameInput, 'Formulation Y');
    userEvent.click(screen.getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Formulation Y')).toBeInTheDocument();
  });

  it('shows placeholder indicator for missing values', async () => {
    render(<FormulationComparison />);
    userEvent.click(screen.getByRole('button', { name: /add formulation option/i }));
    userEvent.type(screen.getByLabelText(/formulation name/i), 'Formulation Z');
    userEvent.clear(screen.getByLabelText(/ingredient a/i));
    userEvent.type(screen.getByLabelText(/ingredient a/i), '5');
    userEvent.clear(screen.getByLabelText(/ingredient b/i));
    userEvent.type(screen.getByLabelText(/ingredient b/i), '15');
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Description and Ingredient C should show placeholder
    const table = screen.getByRole('table');
    const rows = within(table).getAllByRole('row');
    // Description row
    expect(within(rows[2]).getByLabelText(/no value entered/i)).toBeInTheDocument();
    // Ingredient C row
    expect(within(rows[5]).getByLabelText(/no value entered/i)).toBeInTheDocument();
  });

  it('removes a formulation option', async () => {
    render(<FormulationComparison />);
    userEvent.click(screen.getByRole('button', { name: /add formulation option/i }));
    userEvent.type(screen.getByLabelText(/formulation name/i), 'To Remove');
    userEvent.clear(screen.getByLabelText(/ingredient a/i));
    userEvent.type(screen.getByLabelText(/ingredient a/i), '1');
    userEvent.clear(screen.getByLabelText(/ingredient b/i));
    userEvent.type(screen.getByLabelText(/ingredient b/i), '2');
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Remove button
    const removeBtn = screen.getByRole('button', { name: /remove formulation option 1/i });
    userEvent.click(removeBtn);

    // Should show empty state again
    expect(await screen.findByText(/no formulation options added yet/i)).toBeInTheDocument();
  });

  it('sanitizes malicious input and prevents script execution', async () => {
    render(<FormulationComparison />);
    userEvent.click(screen.getByRole('button', { name: /add formulation option/i }));
    userEvent.type(screen.getByLabelText(/formulation name/i), '<img src=x onerror=alert(1) />');
    userEvent.clear(screen.getByLabelText(/ingredient a/i));
    userEvent.type(screen.getByLabelText(/ingredient a/i), '1');
    userEvent.clear(screen.getByLabelText(/ingredient b/i));
    userEvent.type(screen.getByLabelText(/ingredient b/i), '2');
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Should not render as HTML, but as sanitized text
    expect(screen.getByText('<img src=x onerror=alert(1) />')).toBeInTheDocument();
    // Should not execute script
    expect(window.alert).not.toHaveBeenCalled();
  });

  it('supports keyboard navigation for all actions', async () => {
    render(<FormulationComparison />);
    const addBtn = screen.getByRole('button', { name: /add formulation option/i });
    addBtn.focus();
    expect(addBtn).toHaveFocus();

    // Open modal with keyboard
    fireEvent.keyDown(addBtn, { key: 'Enter', code: 'Enter' });
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Tab through fields
    const inputs = screen.getAllByRole('textbox');
    inputs[0].focus();
    expect(inputs[0]).toHaveFocus();

    // Escape closes modal
    fireEvent.keyDown(window, { key: 'Escape', code: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('clears all data on page refresh (session only)', async () => {
    render(<FormulationComparison />);
    userEvent.click(screen.getByRole('button', { name: /add formulation option/i }));
    userEvent.type(screen.getByLabelText(/formulation name/i), 'Session Test');
    userEvent.clear(screen.getByLabelText(/ingredient a/i));
    userEvent.type(screen.getByLabelText(/ingredient a/i), '1');
    userEvent.clear(screen.getByLabelText(/ingredient b/i));
    userEvent.type(screen.getByLabelText(/ingredient b/i), '2');
    userEvent.click(screen.getByRole('button', { name: /add formulation/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Session Test')).toBeInTheDocument();

    // Simulate page refresh by re-mounting
    render(<FormulationComparison />);
    expect(screen.getByText(/no formulation options added yet/i)).toBeInTheDocument();
  });
});