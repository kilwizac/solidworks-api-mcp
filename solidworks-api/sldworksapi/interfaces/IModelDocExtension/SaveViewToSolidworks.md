---
type: method
interface: IModelDocExtension
member: SaveViewToSolidworks
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.SaveViewToSolidworks

Saves the specified named view of this model to SOLIDWORKS.

## Signature

```csharp
System.Boolean SaveViewToSolidworks(System.String ViewName)
```

## Parameters

- `ViewName` (System.String): Custom view name

## Return Value

True if named view successfully saved, false if not

## Remarks

For more information, read SOLIDWORKS Design user-interface help > Detailing and Drawings > Drawings > Standard Drawing Views > Adding Named Views.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

- [Example on the help page of IModelDocExtension.SaveViewToSolidworks](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~SaveViewToSolidworks.html)
