---
type: method
interface: IInterference
member: IGetComponents
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
---

# IInterference.IGetComponents

Gets the components that interfere with each other.

## Signature

```csharp
Component2 IGetComponents(System.Int32 ComponentCount)
```

## Parameters

- `ComponentCount` (System.Int32): Number of components interfering with each other

## Return Value

- in-process, unmanaged C++: Pointer to an array of components interfering with each other

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IInterference::GetComponentCount before calling this method to determine the size of the array.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IInterference.Components`
- `IInterferenceDetectionMgr.GetInterferenceComponentCount`
- `IInterferenceDetectionMgr.GetInterferenceComponents`
- `IInterferenceDetectionMgr.IGetInterferenceComponents`
- `IInterferenceDetectionMgr.MakeInterferingPartsTransparent`
- `IInterferenceDetectionMgr.NonInterferingComponentDisplay`
- `IInterferenceDetectionMgr.TreatSubAssembliesAsComponents`
