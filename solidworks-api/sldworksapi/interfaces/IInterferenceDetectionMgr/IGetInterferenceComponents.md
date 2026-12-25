---
type: method
interface: IInterferenceDetectionMgr
member: IGetInterferenceComponents
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.IGetInterferenceComponents

Calculates and gets the interfering components.

## Signature

```csharp
Component2 IGetInterferenceComponents(System.Int32 InterfernceComponentCount)
```

## Parameters

- `InterfernceComponentCount` (System.Int32): Number of interfering components

## Return Value

- in-process, unmanaged C++: Pointer to an array of interfering components

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IInteferenceDetectionMgr::GetInterferenceComponentCount to get the size for the array of interfering components.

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
- `IInterferenceDetectionMgr.IGetComponentsTransformInterference`
