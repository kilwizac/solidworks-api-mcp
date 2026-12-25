---
type: method
interface: IAssemblyDoc
member: SelectiveOpen
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [assemblies, core, file-io, selections, ui]
---

# IAssemblyDoc.SelectiveOpen

Selectively opens the components of an assembly that is opened in Large Design Review mode.

## Signature

```csharp
System.Boolean SelectiveOpen(System.Boolean SelectedComponents, System.Boolean OpenLightWeight)
```

## Parameters

- `SelectedComponents` (System.Boolean): True to open only the components in the current selection list, false to open all of the components in the assembly
- `OpenLightWeight` (System.Boolean): True to open the components in lightweight mode, false to not

## Return Value

True if successful, false if not (see Remarks)

## Remarks

This method only works for assemblies that are opened in Large Design Review mode.

To open an assembly in Large Design Review mode:
1. Call ISldWorks::GetOpenDocSpec to create an instance of IDocumentSpecification.
2. Set IDocumentSpecification::ViewOnly to true.
3. Call ISldWorks::OpenDoc7, passing it the instance of IDocumentSpecification.

Before calling this method, call IModelDocExtension::SelectByID2 to select the components that you want to open.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Open Assembly in Large Design Review Mode (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VB.htm)
- [Open Assembly in Large Design Review Mode (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VBNET.htm)
- [Open Assembly in Large Design Review Mode (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_CSharp.htm)

## See Also

- `ISldWorks.OpenDoc6`
- `IAssemblyDoc.GetComponents`
- `IAssemblyDoc.GetLightWeightComponentCount`
- `IAssemblyDoc.MakeLightWeight`
- `IAssemblyDoc.ResolveAllLightweight`
- `IAssemblyDoc.ResolveAllLightWeightComponents`
- `IAssemblyDoc.ResolveOutOfDateLightWeightComponents`
