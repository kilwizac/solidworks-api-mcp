---
type: method
interface: IMotionStudy
member: CreateFeature
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# IMotionStudy.CreateFeature

Creates a simulation feature using its feature data object.

## Signature

```csharp
System.Object CreateFeature(System.Object FeatureData)
```

## Parameters

- `FeatureData` (System.Object): Feature data object

## Return Value

Feature

## Remarks

You can use IMotionStudy::CreateDefinition to populate FeatureData of this method to create these simulation features:
- 3DContact
- Damper
- Force
- Gravity
- Motor
- Spring

A motion study must be active when defining and creating a simulation feature. If a motion study is not active, then this method returns null or nothing.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Add Spring to Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_CSharp.htm)
- [Add Spring to Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_VBNET.htm)
- [Add Spring to Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_VB.htm)
