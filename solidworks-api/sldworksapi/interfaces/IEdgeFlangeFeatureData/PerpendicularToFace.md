---
type: property
interface: IEdgeFlangeFeatureData
member: PerpendicularToFace
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.PerpendicularToFace

Gets or sets whether to set this edge flange perpendicular to the angle reference face.

## Signature

```csharp
System.Boolean PerpendicularToFace {get; set;}
```

## Return Value

True to set this edge flange perpendicular to the angle reference face, false to set it parallel to the angle reference face (default)

## Remarks

This property is valid only if IEdgeFlangeFeatureData::AngleReference is not null.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
