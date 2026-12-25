---
type: method
interface: IMacroFeatureData
member: GetIconFileCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, file-io]
---

# IMacroFeatureData.GetIconFileCount

Gets the number of the files for the icons for this macro feature.

## Signature

```csharp
System.Int32 GetIconFileCount()
```

## Return Value

Number of files for the icons

## Remarks

Call this method before calling IMacroFeatureData::IGetIconFiles to determine the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IMacroFeatureData.IGetIconFiles`
- `IMacroFeatureData.ISetIconFiles`
- `IMacroFeatureData.IconFiles`
