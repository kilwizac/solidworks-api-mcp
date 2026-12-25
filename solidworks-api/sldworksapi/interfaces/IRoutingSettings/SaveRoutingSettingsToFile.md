---
type: method
interface: IRoutingSettings
member: SaveRoutingSettingsToFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [file-io]
---

# IRoutingSettings.SaveRoutingSettingsToFile

Saves routing settings to the specified file.

## Signature

```csharp
System.Boolean SaveRoutingSettingsToFile(System.String RoutingSettingsFilename)
```

## Parameters

- `RoutingSettingsFilename` (System.String): Full path name of file to which to save routing settings; file name must have an extension of .sqy

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [IRoutingSettings](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRoutingSettings.html)

## See Also

- `IRoutingSettings.LoadRoutingSettingsFromFile`
