---
type: method
interface: IFeatureManager
member: GetPreTrimmedBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IFeatureManager.GetPreTrimmedBodies

Gets the temporary trimmed bodies using the specified target sheet (surface) body according to the trim tools previously defined by IFeatureManager::PreTrimSurface.

## Signature

```csharp
System.Object GetPreTrimmedBodies(Body2 TargetSurface)
```

## Parameters

- `TargetSurface` (Body2): Target sheet body

## Return Value

Array of temporary trimmed bodies

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IFeatureManager.PostTrimSurface`
