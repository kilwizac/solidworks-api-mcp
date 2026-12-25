---
type: property
interface: IProjectionCurveFeatureData
member: Sketch
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, sketches]
readonly: false
---

# IProjectionCurveFeatureData.Sketch

Gets or sets the sketch to project in this projection curve feature.

## Signature

```csharp
System.Object Sketch {get; set;}
```

## Return Value

ISketch

## Remarks

You cannot use this property to get or set the target sketch for sketch-on-sketch projection curve features. You can only pre-select the target sketch before creating the feature. See the IProjectionCurveFeatureData Remarks.

Use IFeature::GetSpecificFeature2 to get the ISketch object from the selected IFeature object.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IProjectionCurveFeatureData.Reverse`
