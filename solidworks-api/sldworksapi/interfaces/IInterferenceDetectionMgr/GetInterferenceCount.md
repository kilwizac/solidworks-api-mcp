---
type: method
interface: IInterferenceDetectionMgr
member: GetInterferenceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.GetInterferenceCount

Calculates and gets the number of interferences.

## Signature

```csharp
System.Int32 GetInterferenceCount()
```

## Return Value

Number of interferences

## Remarks

Call this method before calling IInterferenceDetectionMgr::IGetInterferences to determine the size of the array for the interferences.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run Interference Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_CSharp.htm)
- [Run Interference Detection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VBNET.htm)
- [Run Interference Detection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VB.htm)

## See Also

- `IInterferenceDetectionMgr.GetInterferences`
