---
type: property
interface: IDesignTable
member: LinkToFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [documents, file-io]
readonly: false
---

# IDesignTable.LinkToFile

Gets or sets whether to link the design table to the model.

## Signature

```csharp
System.Boolean LinkToFile {get; set;}
```

## Return Value

True to link the design table to the model, false to not

## Remarks

When a design table is linked to the model, any changes you make to the design table outside of the SOLIDWORKS Design software are reflected in the design table within the SOLIDWORKS Design model, and vice versa.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## See Also

- `IDesignTable.FileName`
- `IDesignTable.SourceType`
- `IDesignTable.UpdateModel`
