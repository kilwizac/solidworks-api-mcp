---
type: method
interface: ICosmosMotionStudyResults
member: ExportCSVFile
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents, file-io]
---

# ICosmosMotionStudyResults.ExportCSVFile

Exports a plot to a comma-separated value (.csv) formatted file.

## Signature

```csharp
System.Boolean ExportCSVFile(System.Object PlotFeature, System.String FileName)
```

## Parameters

- `PlotFeature` (System.Object): Plot
- `FileName` (System.String): Fully qualified path for the the .csv file

## Return Value

True if the plot is exported to a .csv file, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
