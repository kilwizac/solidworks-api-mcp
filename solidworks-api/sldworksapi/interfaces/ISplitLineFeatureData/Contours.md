---
type: property
interface: ISplitLineFeatureData
member: Contours
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ISplitLineFeatureData.Contours

Gets or sets the contours for this split line feature.

## Signature

```csharp
System.Object Contours {get; set;}
```

## Return Value

Array of contours of one of the following types:
- Sketch contour
- Sketch region

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 SP0 and later

## See Also

- `ISplitLineFeatureData.GetContoursCount`
- `ISplitLineFeatureData.IGetContours`
- `ISplitLineFeatureData.ISetContours`
