---
type: method
interface: ICutListSortOptions
member: SetFacesOrFeaturesToExclude
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, features, geometry]
---

# ICutListSortOptions.SetFacesOrFeaturesToExclude

Sets the faces or features to exclude from cut list sorting.

## Signature

```csharp
System.Int32 SetFacesOrFeaturesToExclude(System.Object Entities)
```

## Parameters

- `Entities` (System.Object): Array of IFace2 or IFeature to exclude

## Return Value

Error code as defined in swCutListExclusionStatus_e

## Remarks

In order to avoid cut list sorting issues using IBodyFolder::SortCutList, the Entities array must contain entities of selection type BODYFEATURE or FACE.

Faces and features you cannot exclude:
- Chamfers that remove an entire face.
- Suppressed features.
- Features that create new bodies from sketches, such as boss-extrude, revolve, and sweep.
- Certain sheet metal features.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ICutListSortOptions.GetFacesOrFeaturesToExclude`
