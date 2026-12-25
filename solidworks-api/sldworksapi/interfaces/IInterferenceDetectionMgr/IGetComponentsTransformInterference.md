---
type: method
interface: IInterferenceDetectionMgr
member: IGetComponentsTransformInterference
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.IGetComponentsTransformInterference

Calculates and gets the interfering components for the specified components and math transform.

## Signature

```csharp
System.Boolean IGetComponentsTransformInterference(System.Int32 NumOfComponent, ref Component2 Component, ref MathTransform Transform, System.Int32 NumOfIntComponent, out Component2 InterferingComponent)
```

## Parameters

- `NumOfComponent` (System.Int32): Number of components in array specified by Component
- `Component` (Component2):

  - in-process, unmanaged C++: Pointer to an array of components

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `Transform` (MathTransform): IMathTransform
- `NumOfIntComponent` (System.Int32): Number of interfering components in array returned by this method (see Remarks)
- `InterferingComponent` (Component2):

  - in-process, unmanaged C++: Pointer to an array of interfering components

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if successful, false if not

## Remarks

Before calling this method, call IInterferenceDetectionMgr::GetComponentsTransformInterferenceCount to populate NumOfIntComponent.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IInterferenceDetectionMgr.GetComponentsTransformInterference`
- `IInterferenceDetectionMgr.CreateFastenersFolder`
- `IInterferenceDetectionMgr.IgnoreHiddenBodies`
- `IInterferenceDetectionMgr.IncludeMultibodyPartInterferences`
- `IInterferenceDetectionMgr.MakeInterferingPartsTransparent`
- `IInterferenceDetectionMgr.NonInterferingComponentDisplay`
- `IInterferenceDetectionMgr.ShowIgnoredInterferences`
- `IInterferenceDetectionMgr.TreatCoincidenceAsInterference`
- `IInterferenceDetectionMgr.TreatSubAssembliesAsComponents`
- `IInterferenceDetectionMgr.IGetInterferenceComponents`
