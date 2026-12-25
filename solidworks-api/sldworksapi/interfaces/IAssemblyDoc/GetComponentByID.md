---
type: method
interface: IAssemblyDoc
member: GetComponentByID
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetComponentByID

Gets a top-level assembly component using its component ID.

## Signature

```csharp
System.Object GetComponentByID(System.Int32 ID)
```

## Parameters

- `ID` (System.Int32): Component ID of top-level assembly component (see Remarks)

## Return Value

Top-level component

## Remarks

Call IComponent2::GetID before calling this method to get the component ID of the top-level assembly component to pass to this method.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Top-level Components Using Component IDs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Top-level_Component_Using_Component_IDs_Example_CSharp.htm)
- [Get Top-level Components Using Component IDs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Top-level_Component_Using_Component_IDs_Example_VBNET.htm)
- [Get Top-level Components Using Component IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Top-level_Component_Using_Component_IDs_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetComponentByName`
- `IAssemblyDoc.GetComponents`
- `IAssemblyDoc.IGetComponents`
