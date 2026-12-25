---
type: property
interface: IFeatureManager
member: FeatureName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: true
---

# IFeatureManager.FeatureName

Gets the feature name for the specified feature ID.

## Signature

```csharp
System.String FeatureName(System.Int32 NameID) {get;}
```

## Parameters

- `NameID` (System.Int32): Feature ID as defined in swFeatureNameID_e

## Return Value

Feature name

## Availability

SOLIDWORKS 2005 FCS, Revision Number

## See Also

- `IFeature.GetTypeName`
- `IFeatureManager.ShowFeatureName`
- `IFeature.Name`
