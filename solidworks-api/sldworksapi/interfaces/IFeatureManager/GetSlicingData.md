---
type: method
interface: IFeatureManager
member: GetSlicingData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
---

# IFeatureManager.GetSlicingData

Gets a new slicing data object with default parameter values.

## Signature

```csharp
System.Object GetSlicingData()
```

## Return Value

ISlicingData

## Remarks

Before calling this method to access default slicing parameters, you must pre-select the first reference entity/entities for slicing.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the ISlicingData example.

## See Also

- `IFeatureManager.InsertSlicing`
