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

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

See the IRoutingSettings examples.

## See Also

- `IRoutingSettings.LoadRoutingSettingsFromFile`
