---
type: property
interface: IInterferenceDetectionMgr
member: TreatCoincidenceAsInterference
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
readonly: false
---

# IInterferenceDetectionMgr.TreatCoincidenceAsInterference

Gets or sets whether to treat coincident entities as interference.

## Signature

```csharp
System.Boolean TreatCoincidenceAsInterference {get; set;}
```

## Return Value

True to treat coincident entities as interference, false to not

## Remarks

Currently, the value set for this property:
- exists only while the InterferenceDetectionMgr object is in scope; i.e., setting this property is temporary.
- does not persist across SOLIDWORKS Design sessions.
- does not persist into the next invocation of interference detection in the user interface.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run Interference Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_CSharp.htm)
- [Run Interference Detection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VBNET.htm)
- [Run Interference Detection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VB.htm)
- [Get Interferences Using a Transform (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Detect_Interferences_Using_a_Transform_Example_CSharp.htm)
- [Get Interferences Using a Transform (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Detect_Interferences_Using_a_Transform_Example_VBNET.htm)
- [Get Interferences Using a Transform (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Detect_Interferences_Using_a_Transform_Example_VB.htm)
