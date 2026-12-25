---
type: method
interface: IWizardHoleFeatureData2
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWizardHoleFeatureData2.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the Hole Wizard feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected

## Remarks

Call this method before calling IWizardHoleFeatureData2::IGetFeatureScopeBodies.

If IWizardHoleFeatureData2::FeatureScope is false, then the return value is 0.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWizardHoleFeatureData2.ISetFeatureScopeBodies`
- `IWizardHoleFeatureData2.AutoSelect`
- `IWizardHoleFeatureData2.FeatureScopeBodies`
