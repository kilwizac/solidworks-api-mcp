---
type: method
interface: IInterferenceDetectionMgr
member: GetComponentsTransformInterference
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.GetComponentsTransformInterference

Calculates and gets the interfering components for the specified components and math transform.

## Signature

```csharp
System.Boolean GetComponentsTransformInterference(System.Object Component, System.Object Transform, out System.Object InterferingComponent)
```

## Parameters

- `Component` (System.Object): Array of IComponent2s with which to detect interference
- `Transform` (System.Object): IMathTransform
- `InterferingComponent` (System.Object): Array of interfering IComponent2s

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Detect Interferences Using a Transform (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Detect_Interferences_Using_a_Transform_Example_VB.htm)
- [Detect Interferences Using a Transform (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Detect_Interferences_Using_a_Transform_Example_VBNET.htm)
- [Detect Interferences Using a Transform (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Detect_Interferences_Using_a_Transform_Example_CSharp.htm)

## See Also

- `IInterferenceDetectionMgr.IGetComponentsTransformInterference`
- `IInterferenceDetectionMgr.GetInterferenceComponents`
- `IInterferenceDetectionMgr.IGetInterferenceComponents`
- `IInterferenceDetectionMgr.GetInterferences`
- `IInterferenceDetectionMgr.IGetInterferences`
- `IInterferenceDetectionMgr.CreateFastenersFolder`
- `IInterferenceDetectionMgr.IgnoreHiddenBodies`
- `IInterferenceDetectionMgr.IncludeMultibodyPartInterferences`
- `IInterferenceDetectionMgr.MakeInterferingPartsTransparent`
- `IInterferenceDetectionMgr.NonInterferingComponentDisplay`
- `IInterferenceDetectionMgr.ShowIgnoredInterferences`
- `IInterferenceDetectionMgr.TreatCoincidenceAsInterference`
- `IInterferenceDetectionMgr.TreatSubAssembliesAsComponents`
- `IInterferenceDetectionMgr.GetComponentsTransformInterferenceCount`
