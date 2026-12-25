---
type: method
interface: IModelDocExtension
member: UpdateSunLight
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.UpdateSunLight

Updates sunlight position, color, and background image.

## Signature

```csharp
System.Boolean UpdateSunLight()
```

## Return Value

True if the update is successful, false if not

## Remarks

Before calling this method, call IModelDocExtension::SetSunLightAdvancedPropertyValues to set sunlight advanced properties.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IModelDocExtension.GetSunLightAdvancedPropertyValues`
- `IModelDocExtension.SunLightInformation`
