---
type: method
interface: IModelDoc2
member: InsertDeleteFace2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, geometry, ui]
---

# IModelDoc2.InsertDeleteFace2

Obsolete. Superseded by IModelDocExtension::InsertDeleteFace.

## Signature

```csharp
System.Boolean InsertDeleteFace2(System.Int32 Refill)
```

## Parameters

- `Refill` (System.Int32):

  - 1 refills the face after it is deleted
  - 0 does not

## Return Value

True if a DeleteFace feature is inserted in the model, false if not

## Remarks

This is a part-level operation and only works when the model is a IPartDoc.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Delete Selected Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Selected_Faces_Example_VB.htm)

## See Also

- `IFeatureManager.EditDeleteFace`
