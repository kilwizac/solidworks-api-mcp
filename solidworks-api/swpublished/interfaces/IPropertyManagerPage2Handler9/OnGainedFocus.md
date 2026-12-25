---
type: method
interface: IPropertyManagerPage2Handler9
member: OnGainedFocus
returns: void
docset: swpublished
deprecated: false
since_version: unknown
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnGainedFocus

Called when a control (edit box, combo box, list box, or number box) gains focus on this PropertyManager page.

## Signature

```csharp
void OnGainedFocus(System.Int32 Id)
```

## Parameters

- `Id` (System.Int32): ID of the control that gained focus

## Remarks

To handle selection box focus, use IPropertyManagerPage2Handler9::OnSelectionboxFocusChanged.

## Examples

See the IPropertyManagerPage2Handler9 examples.

## See Also

- `IPropertyManagerPage2Handler9.OnLostFocus`
