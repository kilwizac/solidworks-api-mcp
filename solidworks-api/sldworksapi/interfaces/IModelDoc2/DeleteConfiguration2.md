---
type: method
interface: IModelDoc2
member: DeleteConfiguration2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.DeleteConfiguration2

Deletes a configuration.

## Signature

```csharp
System.Boolean DeleteConfiguration2(System.String ConfigurationName)
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration to delete

## Return Value

True if the configuration is deleted, false if not

## Remarks

The configuration cannot be the active configuration.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.AddConfiguration3`
- `IModelDoc2.EditConfiguration3`
- `IModelDoc2.GetConfigurationByName`
- `IModelDoc2.GetConfigurationCount`
- `IModelDoc2.GetConfigurationNames`
- `IModelDoc2.ShowConfiguration2`
- `IModelDoc2.IAddConfiguration3`
- `IModelDoc2.IGetConfigurationByName`
- `IModelDoc2.IGetConfigurationNames`
- `IConfigurationManager`
- `IConfiguration`
- `IModelDoc2.ConfigurationManager`
