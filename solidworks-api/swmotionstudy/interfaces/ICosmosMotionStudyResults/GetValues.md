---
type: method
interface: ICosmosMotionStudyResults
member: GetValues
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# ICosmosMotionStudyResults.GetValues

Gets a plot's values.

## Signature

```csharp
System.Object GetValues(System.Object PlotFeatureData, System.Object PlotXFeatureData, System.Object PlotYFeatureData)
```

## Parameters

- `PlotFeatureData` (System.Object): Plot's feature data
- `PlotXFeatureData` (System.Object): Plot's x-axis feature data
- `PlotYFeatureData` (System.Object): Array of the plot's y-axis feature data

## Return Value

Motion plot feature output

## Remarks

Typical steps for creating a motion study's plot data and plot:
1. Open an assembly model and create the motion study.
2. Select the model's entities whose motion you want to measure.
3. Perform the calculations and get the results.
4. Create a plot feature data.
5. Create the plot's x-axis and y-axis feature data objects.
6. Set the type of plot.
7. Select the result component.
8. Set the entities for the x-axis and y-axis feature data objects.
9. Get the plot's x-axis and y-axis values and insert and display the plot.

Examine the examples to see the calls for these steps.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Plots and Get Values (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_CSharp.htm)
- [Create Plots and Get Values (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_VBNET.htm)
- [Create Plots and Get Values (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_VB.htm)
