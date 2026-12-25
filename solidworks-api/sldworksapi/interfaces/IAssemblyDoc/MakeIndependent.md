---
type: method
interface: IAssemblyDoc
member: MakeIndependent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.MakeIndependent

Makes the selected component independent.

## Signature

```csharp
System.Boolean MakeIndependent(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and file name where to save the new part (see Remarks)

## Return Value

True if the component is made independent, false if not

## Remarks

Making a component independent saves the component as a new file within the assembly and to the specified path and file name. The new part is referenced in the assembly.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Make Component Independent (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Component_Independent_Example_CSharp.htm)
- [Make Component Independent (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Component_Independent_Example_VBNET.htm)
- [Make Component Independent (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Component_Independent_Example_VB.htm)

## See Also

- `IAssemblyDoc.ReplaceComponents2`
