---
type: method
interface: IRefPlaneFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IRefPlaneFeatureData.ReleaseSelectionAccess

Releases access to the selections that created the reference plane feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IRefPlaneFeatureData::AccessSelections and IRefPlaneFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
