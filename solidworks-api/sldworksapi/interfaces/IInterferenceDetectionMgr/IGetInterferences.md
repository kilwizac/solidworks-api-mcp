---
type: method
interface: IInterferenceDetectionMgr
member: IGetInterferences
returns: Interference
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.IGetInterferences

Calculates and gets the interferences.

## Signature

```csharp
Interference IGetInterferences(System.Int32 InterfernceCount)
```

## Parameters

- `InterfernceCount` (System.Int32): Number of interferences

## Return Value

- in-process, unmanaged C++: Pointer to an array of interferences

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IInterferenceDetectionMgr::GetInterferenceCount to get the size of array for the interferences.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IInterferenceDetectionMgr.GetInterferences`
