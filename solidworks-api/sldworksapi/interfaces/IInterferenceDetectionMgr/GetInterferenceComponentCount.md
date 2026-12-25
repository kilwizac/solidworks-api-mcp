---
type: method
interface: IInterferenceDetectionMgr
member: GetInterferenceComponentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.GetInterferenceComponentCount

Calculates and gets the number of interfering components.

## Signature

```csharp
System.Int32 GetInterferenceComponentCount()
```

## Return Value

Number of interfering components

## Remarks

Call this method before calling IInterferenceDectectionMgr::IGetInterferenceComponents.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IInterferenceDetectionMgr.GetInterferenceComponents`
- `IInterferenceDetectionMgr.MakeInterferingPartsTransparent`
- `IInterferenceDetectionMgr.NonInterferingComponentDisplay`
- `IInterferenceDetectionMgr.TreatSubAssembliesAsComponents`
- `IInterference.GetComponentCount`
- `IInterference.IGetComponents`
- `IInterference.Components`
