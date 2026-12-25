---
type: property
interface: ISimpleFilletFeatureData2
member: RoundCorners
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISimpleFilletFeatureData2.RoundCorners

Gets or sets whether to round the corners of this simple fillet feature.

## Signature

```csharp
System.Boolean RoundCorners {get; set;}
```

## Return Value

True if simple fillet feature has round corners, false if not

## Remarks

This property is valid only if ISimpleFilletFeatureData2::CurvatureContinuous is false, and at least two adjacent edges to fillet are selected.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISimpleHoleFeatureData2.html)
