---
type: method
interface: IAssemblyDoc
member: AddComponentConfiguration
returns: Configuration
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddComponentConfiguration

Adds a new configuration for the last selected assembly component.

## Signature

```csharp
Configuration AddComponentConfiguration(System.String Name, System.String Comment, System.String AlternateName, System.Int32 Options)
```

## Parameters

- `Name` (System.String): Name of new configuration
- `Comment` (System.String): Comment displayed in Configuration Properties
- `AlternateName` (System.String): Alternate configuration name; used if swConfigOption_UseAlternateName is set to true (see Remarks)
- `Options` (System.Int32): Combination of one or more BOOLEAN configuration options as defined in swConfigurationOptions2_e (see Remarks)

## Return Value

IConfiguration

## Remarks

The Options argument can be a combination of any of the following values:
- swConfigOption_SuppressByDefault True if you want to suppress newly added features and mates in this configuration, false if not
- swConfigOption_HideByDefault - True if you want newly added components to be hidden, false if not
- swConfigOption_MinFeatureManager True if you want newly added components to only display their component name in the FeatureManager design tree, false if you want newly added components to display their name and each of their features in the FeatureManager design tree
- swConfigOption_DontActivate - True if you do not want the new configuration activated, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13
