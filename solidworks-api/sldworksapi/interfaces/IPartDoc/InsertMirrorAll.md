---
type: method
interface: IPartDoc
member: InsertMirrorAll
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, parts, ui]
---

# IPartDoc.InsertMirrorAll

Mirrors the part about a selected planar face.

## Signature

```csharp
System.Boolean InsertMirrorAll()
```

## Return Value

True if the feature is successfully created, false if not

## Remarks

This method returns a True or false to indicate whether or not the mirror-all feature was created. If it is successful, the newly created feature remains selected after the method runs. You can use ISelectionMgr::GetSelectedObject6 to retrieve this object.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPartDoc.MirrorPart`
- `IFeatureManager.InsertMirrorFeature`
- `IPartDoc.MirrorFeature`
