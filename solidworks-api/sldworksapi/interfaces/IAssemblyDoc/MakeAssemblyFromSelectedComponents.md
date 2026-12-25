---
type: method
interface: IAssemblyDoc
member: MakeAssemblyFromSelectedComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies, core, selections, ui]
---

# IAssemblyDoc.MakeAssemblyFromSelectedComponents

Creates a new assembly comprised of the selected components of this assembly.

## Signature

```csharp
System.Boolean MakeAssemblyFromSelectedComponents(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and filename of the new assembly

## Return Value

True if a new assembly is created, false if not

## Remarks

If Tools > Options > System Options > Assemblies > Save new components to external files is selected, then a virtual sub-assembly is created and saved to an external file. Be sure to save the parent assembly before calling this method.

If Tools > Options > System Options > Assemblies > Save new components to external files is not selected, then the FileName input parameter is ignored, and only a virtual sub-assembly is created.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Make Assembly From Selected Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Assembly_From_Selected_Components_Example_VBNET.htm)
- [Make Assembly From Selected Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Assembly_From_Selected_Components_Example_VB.htm)
- [Make Assembly From Selected Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Assembly_From_Selected_Components_Example_CSharp.htm)
