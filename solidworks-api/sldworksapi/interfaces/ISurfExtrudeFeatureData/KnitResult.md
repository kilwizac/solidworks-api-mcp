---
type: property
interface: ISurfExtrudeFeatureData
member: KnitResult
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISurfExtrudeFeatureData.KnitResult

Gets or sets whether to knit the bodies created by deleting original faces in an extruded surface.

## Signature

```csharp
System.Boolean KnitResult {get; set;}
```

## Return Value

True to knit the bodies created by deleting original faces, false to not (see Remarks)

## Remarks

This property is only available if:
- ISurfExtrudeFeatureData::BothDirections = false.
- ISurfExtrudeFeatureData::DeleteOriginalFace = true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

See the ISurfExtrudeFeatureData examples.
