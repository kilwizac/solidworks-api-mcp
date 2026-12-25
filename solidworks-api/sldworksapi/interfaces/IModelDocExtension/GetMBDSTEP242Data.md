---
type: method
interface: IModelDocExtension
member: GetMBDSTEP242Data
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [core, ui]
---

# IModelDocExtension.GetMBDSTEP242Data

Gets the SOLIDWORKS MBD STEP 242 data object.

## Signature

```csharp
System.Object GetMBDSTEP242Data()
```

## Return Value

IMBDSTEP242Data

## Remarks

SOLIDWORKS Model Based Definition (MBD) is an integrated drawingless manufacturing solution for SOLIDWORKS.

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

See the SOLIDWORKS Help for details about MBD.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3

## Examples

See the IMBDSTEP242DATA example.
