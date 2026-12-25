---
type: method
interface: IFeatureManager
member: EditDeleteFace
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, geometry]
---

# IFeatureManager.EditDeleteFace

Edits a DeleteFace feature.

## Signature

```csharp
System.Boolean EditDeleteFace(System.Int32 Refill)
```

## Parameters

- `Refill` (System.Int32):

  - 1 refills the face after it is deleted
  - 0 does not

## Return Value

True if the operation succeeds, false if not

## Remarks

This method assumes that the new faces to delete and the DeleteFace feature are selected.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IDeleteFaceFeatureData`
- `IModelDocExtension.InsertDeleteFace`
