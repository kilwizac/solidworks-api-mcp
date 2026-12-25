---
type: method
interface: IPropertyManagerPage2Handler5
member: OnComboboxEditChanged
returns: void
docset: swpublished
deprecated: true
since_version: 2008 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler5.OnComboboxEditChanged

Obsoleted. Superseded by IPropertyManagerPage2Handler6::OnComboboxEditChanged.

## Signature

```csharp
void OnComboboxEditChanged(System.Int32 Id, System.String Text)
```

## Parameters

- `Id` (System.Int32): ID of the combo box
- `Text` (System.String): Text string

## Remarks

This method is only called if the combo box was set up as an editable text box. If the combo box is set up to as a static text box, then this method is not called.

If the user can edit the text in the text box, then use this method with IPropertyManagerPage2Handler5::OnComboxSelectionChanged to find out what is in the text box of the combo box.

When this method is called, the control may not yet be updated with the current selection, so the IPropertyManagerPageCombobox::CurrentSelection property is not reliable. The text passed into this method is the up-to-date text.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
