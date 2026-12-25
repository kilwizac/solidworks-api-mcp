---
type: method
interface: IInterferenceDetectionMgr
member: GetComponentsTransformInterferenceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.GetComponentsTransformInterferenceCount

Calculates and gets the number of interfering components for the specified components and math transform.

## Signature

```csharp
System.Int32 GetComponentsTransformInterferenceCount(System.Int32 NumOfComponent, ref Component2 Component, ref MathTransform Transform)
```

## Parameters

- `NumOfComponent` (System.Int32): Number of components in the Component array
- `Component` (Component2): Array of IComponent2s
- `Transform` (MathTransform): IMathTransform

## Return Value

Number of interfering components

## Remarks

Call this method before calling IInterferenceDetectionMgr::IGetComponentsTransformInterference to get the size of the array returned by that method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
