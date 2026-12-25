---
type: property
interface: ISweepFeatureData
member: AlignWithEndFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# ISweepFeatureData.AlignWithEndFaces

Gets or sets whether to align this sweep with the end faces.

## Signature

```csharp
System.Boolean AlignWithEndFaces {get; set;}
```

## Return Value

True aligns the sweep with the end faces (default for swept-cut and swept-boss), false does not (default for swept-surface) (see Remarks)

## Remarks

You must set this property to false if ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)
