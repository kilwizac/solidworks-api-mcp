---
type: property
interface: IComponent2
member: Visible
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IComponent2.Visible

Gets or sets the visibility state of this component.

## Signature

```csharp
System.Int32 Visible {get; set;}
```

## Return Value

Visibility state as defined in swComponentVisibilityState_e

## Remarks

This functionality is also available using IModelDoc2::HideComponent2 and IModelDoc2::ShowComponent2.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Open Assembly in Large Design Review Mode (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_CSharp.htm)
- [Open Assembly in Large Design Review Mode (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VBNET.htm)
- [Open Assembly in Large Design Review Mode (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VB.htm)

## See Also

- `IAssemblyDoc.ISetComponentVisibility`
- `IAssemblyDoc.SetComponentVisibility`
- `IComponent2.GetVisibility`
- `IComponent2.IGetVisibility`
- `IComponent2.ISetVisibility`
- `IComponent2.SetVisibility`
- `IComponent2.IsHidden`
- `IAssemblyDoc.CompConfigProperties5`
