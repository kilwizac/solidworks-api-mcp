---
type: method
interface: IAssemblyDoc
member: InsertNewPart2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies, core, parts, ui]
---

# IAssemblyDoc.InsertNewPart2

Inserts a new part on the specified face or plane.

## Signature

```csharp
System.Int32 InsertNewPart2(System.String FilePathIn, System.Object Face_or_Plane_to_select)
```

## Parameters

- `FilePathIn` (System.String): Path and filename for the new part
- `Face_or_Plane_to_select` (System.Object): Face or reference plane where to insert the new part

## Return Value

Error code as defined by swInsertNewPartErrorCode_e

## Remarks

The Face_or_Plane_to_select argument can be a face or reference plane, which means that you have to call IFeature::GetSpecificFeature2 first.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## Examples

- [Insert Join Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_CSharp.htm)
- [Insert Join Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VBNET.htm)
- [Insert Join Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VB.htm)

## See Also

- `IPartDoc`
