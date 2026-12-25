---
type: property
interface: IMotionStudy
member: StudyType
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IMotionStudy.StudyType

Gets or sets the type of this study.

## Signature

```csharp
System.Int32 StudyType {get; set;}
```

## Return Value

Study type as defined by swMotionStudyType_e; 0 if not a SOLIDWORKS Motion study

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Simulation Gravity Feature (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Simulation_Gravity_Feature_Example_VB.htm)
- [Create Simulation Gravity Feature (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Simulation_Gravity_Feature_Example_VBNET.htm)
- [Create Simulation Gravity Feature (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Simulation_Gravity_Feature_Example_CSharp.htm)

## See Also

- `IMotionStudy.GetSupportedStudyTypes`
