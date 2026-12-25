---
type: method
interface: IModelDoc2
member: IAddConfiguration3
returns: Configuration
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IAddConfiguration3

Adds a new configuration to this model document.

## Signature

```csharp
Configuration IAddConfiguration3(System.String Name, System.String Comment, System.String AlternateName, System.Int32 Options)
```

## Parameters

- `Name` (System.String): Name of the new configuration
- `Comment` (System.String): Comment displayed in Configuration Properties
- `AlternateName` (System.String): Alternate configuration name; used if swConfigOption_UseAlternateName is set to True
- `Options` (System.Int32): Combination of one or more BOOLEAN configuration options as defined in swConfigurationOptions2_e (see Remarks)

## Remarks

The Options argument can be a combination of any of the following values:
- swConfigOption_SuppressByDefault –True if you want to suppress newly added features and mates in this configuration, false if not
- swConfigOption_HideByDefault - True if you want newly added components to be hidden, false if not
- swConfigOption_MinFeatureManager –True if you want newly added components to only display their component name in the FeatureManager design tree, false if you want newly added components to display their name and each of their features in the FeatureManager design tree
- swConfigOption_DontActivate - True if you do not want the new configuration activated, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetConfigurationByName`
- `IModelDoc2.GetConfigurationCount`
- `IModelDoc2.GetConfigurationNames`
- `IModelDoc2.IGetConfigurationByName`
- `IModelDoc2.IGetCustomInfoNames2`
- `IModelDoc2.AddConfiguration3`
- `IModelDoc2.ShowConfiguration2`
- `IConfiguration`
- `IConfigurationManager`
