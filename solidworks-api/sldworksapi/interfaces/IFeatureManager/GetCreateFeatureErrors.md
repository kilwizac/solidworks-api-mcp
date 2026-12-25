---
type: method
interface: IFeatureManager
member: GetCreateFeatureErrors
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2024 SP0
categories: [features]
---

# IFeatureManager.GetCreateFeatureErrors

Gets the errors that occurred during the last call to IFeatureManager::CreateFeature.

## Signature

```csharp
System.Int32 GetCreateFeatureErrors(out System.Object Msgs, out System.String FeatureTypeName)
```

## Parameters

- `Msgs` (System.Object): Array of errors as defined by swCreateFeatureError_e
- `FeatureTypeName` (System.String): Feature type name

## Return Value

0 <= Number of messages issued at the time of last call to IFeatureManager::CreateFeature <= 20

## Remarks

This method is valid only after attempting to create Mate Controller features using IFeatureManager::CreateFeature.

## Availability

SOLIDWORKS 2024 FCS, Revision Number 32

## Examples

- [Example on the help page of IFeatureManager.GetCreateFeatureErrors](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~GetCreateFeatureErrors.html)
