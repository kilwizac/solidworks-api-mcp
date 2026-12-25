---
type: property
interface: IDesignTable
member: AutoAddNewParams
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [documents]
readonly: false
---

# IDesignTable.AutoAddNewParams

Gets or sets whether or not to automatically add rows or columns to the design table when new parameters are added to the model.

## Signature

```csharp
System.Boolean AutoAddNewParams {get; set;}
```

## Return Value

True to automatically add rows or columns, false to not

## Remarks

You must call:
- IDesignTable::EditFeature before setting this property.
- IDesignTable::UpdateFeature after setting this property.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## See Also

- `IDesignTable.AddRow`
- `IDesignTable.GetColumnCount`
- `IDesignTable.GetRowCount`
- `IDesignTable.GetStartColumnNumber`
- `IDesignTable.GetStartRowNumber`
- `IDesignTable.GetTotalColumnCount`
- `IDesignTable.GetVisibleRowCount`
- `IDesignTable.GetVisibleTopRowNumber`
- `IDesignTable.AutoAddNewConfigs`
- `IDesignTable.ColumnHidden`
- `IDesignTable.RowHidden`
