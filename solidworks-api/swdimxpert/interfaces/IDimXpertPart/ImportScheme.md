---
type: method
interface: IDimXpertPart
member: ImportScheme
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2019 SP0
categories: [file-io, parts]
---

# IDimXpertPart.ImportScheme

Imports the tolerance scheme of the specified file to the specified configuration of this open model.

## Signature

```csharp
System.Boolean ImportScheme(System.String Filename, System.String ConfigurationName)
```

## Parameters

- `Filename` (System.String): Full path name of the file whose tolerance scheme to import to ConfigurationName
- `ConfigurationName` (System.String): Name of the configuration in the open model document to which to import the tolerance scheme

## Return Value

True if tolerance scheme successfully imported, false if not

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Example on the help page of IDimXpertPart.ImportScheme](https://help.solidworks.com/2026/english/api/swdimxpertapi/SolidWorks.Interop.swdimxpert~SolidWorks.Interop.swdimxpert.IDimXpertPart~ImportScheme.html)
