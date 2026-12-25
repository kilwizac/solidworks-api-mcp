---
type: method
interface: IConfiguration
member: Set3DExperienceType
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [documents]
---

# IConfiguration.Set3DExperienceType

Converts this configuration in SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Signature

```csharp
System.Boolean Set3DExperienceType(System.Boolean IsPhysicalProduct, System.String RepresentationParentName)
```

## Parameters

- `IsPhysicalProduct` (System.Boolean): True to convert this configuration to a parent configuration (Physical Product/Family), false to convert it to a derived configuration (Representation)
- `RepresentationParentName` (System.String): Parent Physical Product/Family name of derived configuration (Representation); valid only if IsPhysicalProduct is false

## Return Value

True if configuration successfully converted, false if not

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## See Also

- `IConfiguration.Get3DExperienceType`
- `IConfigurationManager.AddCADFamilyConfiguration`
