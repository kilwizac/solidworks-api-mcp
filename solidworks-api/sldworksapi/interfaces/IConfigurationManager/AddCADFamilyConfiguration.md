---
type: method
interface: IConfigurationManager
member: AddCADFamilyConfiguration
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [documents]
---

# IConfigurationManager.AddCADFamilyConfiguration

Adds the specified configuration to SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Signature

```csharp
System.Object AddCADFamilyConfiguration(System.String Name, System.String Description, System.Boolean IsPhysicalProduct, System.String RepresentationParentName, System.Int32 ConfigOptions, System.Int32 ChildCompDisplayOption, System.Boolean Rebuild)
```

## Parameters

- `Name` (System.String): Name of the configuration to add
- `Description` (System.String): Details about the configuration
- `IsPhysicalProduct` (System.Boolean): True to add a parent configuration (Physical Product), false to add a derived configuration (Representation)
- `RepresentationParentName` (System.String): Parent Physical Product name of derived configuration (Representation); valid only if IsPhysicalProduct is false
- `ConfigOptions` (System.Int32): Configuration options as defined by swCADFamilyCfgOptions_e
- `ChildCompDisplayOption` (System.Int32): Child component display option as defined in swChildComponentInBOMOption_e
- `Rebuild` (System.Boolean): True to rebuild the model after adding this configuration, false to not

## Return Value

IConfiguration

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## See Also

- `IConfiguration.Get3DExperienceType`
- `IConfiguration.Set3DExperienceType`
