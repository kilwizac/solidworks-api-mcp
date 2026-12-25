---
type: method
interface: IFreePointCurveFeatureData
member: LoadPointsFromFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, file-io]
---

# IFreePointCurveFeatureData.LoadPointsFromFile

Loads the points for this free-point curve from a file.

## Signature

```csharp
System.Boolean LoadPointsFromFile(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and file name of the free-point curve file that contains the points to load; you can specify .sldcrv files or .txt files that use the same format as .sldcrv files

## Return Value

True if the points loaded successfully, false if not

## Remarks

See SOLIDWORKS Help for details about free-point curve files.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
