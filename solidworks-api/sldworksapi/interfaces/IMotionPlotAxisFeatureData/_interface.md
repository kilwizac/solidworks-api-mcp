---
type: interface
interface: IMotionPlotAxisFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, features]
---

# IMotionPlotAxisFeatureData

Allows access to a plot's x- and y-axis feature data.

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

## Examples

- [Create Plots and Get Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plots_and_Get_Values_Example_CSharp.htm)
- [Create Plots and Get Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plots_and_Get_Values_Example_VBNET.htm)
- [Create Plots and Get Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plots_and_Get_Values_Example_VB.htm)

## See Also

- `IMotionPlotFeatureData`

## Accessors

- `ICosmosMotionStudyResults.CreatePlotXAxisFeatureData`
- `ICosmosMotionStudyResults.CreatePlotYAxisFeatureData`
