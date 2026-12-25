---
type: method
interface: ILibraryFeatureData
member: GetConfigurationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.GetConfigurationCount

Gets the number of library feature configurations.

## Signature

```csharp
System.Int32 GetConfigurationCount()
```

## Return Value

Number of library feature configurations

## Remarks

Call this method before calling ILibraryFeatureData::IGetAllConfigurationNames.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ILibraryFeatureData.GetAllConfigurationNames`
- `ILibraryFeatureData.IGetAllConfigurationNames`
- `ILibraryFeatureData.ConfigurationName`
