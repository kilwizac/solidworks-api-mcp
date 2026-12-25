---
type: property
interface: IMacroFeatureData
member: FeatureTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IMacroFeatureData.FeatureTransform

Gets and sets the macro feature transform.

## Signature

```csharp
MathTransform FeatureTransform {get; set;}
```

## Return Value

Math transform

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IMacroFeatureData.GetEditTargetTransform`
- `IMacroFeatureData.PatternTransform`
