---
type: method
interface: IPropertyManagerPage2Handler9
member: OnLostFocus
returns: void
docset: swpublished
deprecated: false
since_version: unknown
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnLostFocus

Called when a control (edit box, combo box, list box, or number box) loses focus on this PropertyManager page.

## Signature

```csharp
void OnLostFocus(System.Int32 Id)
```

## Parameters

- `Id` (System.Int32): ID of the control that lost focus

## Remarks

To handle selection box focus, use IPropertyManagerPage2Handler9::OnSelectionboxFocusChanged.

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)

## See Also

- `IPropertyManagerPage2Handler9.OnGainedFocus`
