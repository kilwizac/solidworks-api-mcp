---
type: method
interface: IAttribute
member: Delete
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
---

# IAttribute.Delete

Deletes an attribute and lets you indicate whether or not to update the FeatureManager design tree if the deleted attribute appears in it.

## Signature

```csharp
System.Boolean Delete(System.Boolean BuildTree)
```

## Parameters

- `BuildTree` (System.Boolean): True to update the FeatureManager design tree, false to not

## Return Value

True if the attribute is deleted, false if not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Delete Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Faces_Example_VB.htm)
- [Delete Attribute (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_CSharp.htm)
- [Delete Attribute (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_VBNET.htm)
- [Delete Attribute (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_VB.htm)
- [Delete Blended Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_CSharp.htm)
- [Delete Blended Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_VBNET.htm)
- [Delete Blended Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_VB.htm)
