---
type: property
interface: IImportedCurveFeatureData
member: Curves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, file-io]
readonly: false
---

# IImportedCurveFeatureData.Curves

Gets or sets the curves for this imported curve feature.

## Signature

```csharp
System.Object Curves {get; set;}
```

## Return Value

Array of curves (see Remarks)

## Remarks

The curve feature is formed in the order of the input curves.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IImportedCurveFeatureData.GetCurveCount`
- `IImportedCurveFeatureData.IGetCurves`
- `IImportedCurveFeatureData.ISetCurves`
